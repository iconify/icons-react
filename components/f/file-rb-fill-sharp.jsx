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
		"content": `<style>.s_u_vvq9f {
  fill: currentColor;
  d: path("M5 2h8c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1m8 2v5h5ZM4 15a1 1 0 0 1 1-1h2a3 3 0 0 1 1.807 5.393l.9.9a.999.999 0 1 1-1.414 1.414L6.586 20H6v1a1 1 0 0 1-2 0Zm13-1c.66 0 1.329.128 1.903.468c.89.529 1.343 1.51.953 2.508c-.157.401-.432.744-.756 1.024c.324.28.599.623.756 1.024c.39.998-.063 1.979-.953 2.508c-.574.34-1.243.468-1.903.468h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1ZM6 16v2h1a1 1 0 0 0 0-2Zm8 4h3c.298 0 .62-.033.882-.188a.5.5 0 0 0 .103-.078a.6.6 0 0 0-.112-.145c-.31-.318-.776-.502-1.189-.64a1.002 1.002 0 0 1-.578-1.396a1 1 0 0 1 .578-.502c.413-.138.879-.322 1.189-.64a.6.6 0 0 0 .112-.145a.5.5 0 0 0-.103-.078C17.62 16.033 17.298 16 17 16h-3Z");
}
</style><path class="s_u_vvq9f"/>`,
		"fallback": "coolicons:file-rb-fill-sharp",
	});
}

export default Component;
