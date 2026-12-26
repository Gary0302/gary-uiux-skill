import {useSortable} from '@dnd-kit/react/sortable';

import {Handle} from './controls';
import {Remove} from './controls';

import {FlattenedItem} from './types';
import styles from './Tree.module.css';

export interface Props extends FlattenedItem {
  onRemove?(): void;
}

const INDENTATION = 50;

const config = {
  alignment: {
    x: 'start',
    y: 'center',
  },
  transition: {
    idle: true,
  },
} as const;

export function TreeItem({depth, id, index, parentId, onRemove}: Props) {
  const {ref, handleRef, isDragSource} = useSortable({
    ...config,
    id,
    index,
    data: {
      depth,
      parentId,
    },
  });

  return (
    <li
      ref={ref}
      className={styles.TreeItem}
      style={{
        marginLeft: depth * INDENTATION,
      }}
      aria-hidden={isDragSource}
    >
      <span className={styles.Handle}>
        <Handle ref={handleRef} aria-label={`拖曳 ${id}`} />
      </span>
      {id}
      {onRemove && (
        <div className={styles.Action}>
          <Remove onClick={onRemove} aria-label={`移除 ${id}`} />
        </div>
      )}
    </li>
  );
}
