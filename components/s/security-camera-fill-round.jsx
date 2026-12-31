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
		"content": `<style>.t0o6wdbnj {
  fill: currentColor;
  d: path("M3.048 10.363a4 4 0 0 1 2.828-4.899l9.66-2.588a4 4 0 0 1 4.899 2.829l.517 1.932a4 4 0 0 1-2.828 4.899L13 13.908V15a.997.997 0 0 0 1 1h4a1 1 0 0 1 2 0v5a1 1 0 0 1-2 0v-3h-4a3 3 0 0 1-3-3v-.556l-2.536.68a4 4 0 0 1-4.899-2.829ZM16.571 6.74a1 1 0 0 0-1.226-.706a1 1 0 0 0-.706 1.224l.518 1.931a1 1 0 1 0 1.931-.517Zm-5.362 7.648l1.17-.313a1 1 0 0 0-1.17.313");
}
</style><path class="t0o6wdbnj"/>`,
		"fallback": "coolicons:security-camera-fill-round",
	});
}

export default Component;
