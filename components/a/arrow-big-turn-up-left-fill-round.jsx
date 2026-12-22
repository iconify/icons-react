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
		"content": `<style>.q31760b-c {
  fill: currentColor;
  d: path("M12 16v1c0 .898-.572 1.928-1.521 2.089a1.34 1.34 0 0 1-1.186-.382l-6-6a2.414 2.414 0 0 1 0-3.414l6-6c.31-.311.752-.456 1.186-.382C11.428 3.072 12 4.102 12 5v1a.997.997 0 0 0 1 1c2.929.001 4.982 1.51 6.374 4.014c.751 1.352 1.245 2.839 1.626 4.333c.463 1.815.76 3.671.992 5.529a1 1 0 0 1-1.824.679q-1.945-2.918-3.5-4.473c-.92-.919-2.287-2.081-3.668-2.082a.997.997 0 0 0-1 1");
}
</style><path class="q31760b-c"/>`,
		"fallback": "coolicons:arrow-big-turn-up-left-fill-round",
	});
}

export default Component;
