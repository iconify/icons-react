import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.lu_7d_vcm {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Z");
}

.nw9ib_bor {
  d: path("M19 10h-6a1 1 0 0 1-1-1V3a1.002 1.002 0 0 1 1.707-.707l6 6A1 1 0 0 1 19 10m-5-2h2.586L14 5.414ZM4 15a1 1 0 0 1 1-1h2a3 3 0 0 1 1.807 5.393l.9.9a.999.999 0 1 1-1.414 1.414L6.586 20H6v1a1 1 0 0 1-2 0Zm13-1c.66 0 1.329.128 1.903.468c.89.529 1.343 1.51.953 2.508c-.157.401-.432.744-.756 1.024c.324.28.599.623.756 1.024c.39.998-.063 1.979-.953 2.508c-.574.34-1.243.468-1.903.468h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1ZM6 16v2h1a1 1 0 0 0 0-2Zm8 4h3c.298 0 .62-.033.882-.188a.5.5 0 0 0 .103-.078a.6.6 0 0 0-.112-.145c-.31-.318-.776-.502-1.189-.64a1.002 1.002 0 0 1-.578-1.396a1 1 0 0 1 .578-.502c.413-.138.879-.322 1.189-.64a.6.6 0 0 0 .112-.145a.5.5 0 0 0-.103-.078C17.62 16.033 17.298 16 17 16h-3Z");
}
</style><g class="cuyn6tgcc"><path class="lu_7d_vcm"/><path class="nw9ib_bor"/></g>`,
		"fallback": "coolicons:file-rb-bulk-sharp",
	});
}

export default Component;
