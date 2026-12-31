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
		"content": `<style>.h4ha0clis {
  fill: currentColor;
  d: path("M2.789 9.398A3 3 0 0 1 4.91 5.723l11.591-3.106a3 3 0 0 1 3.675 2.122l1.035 3.863a3 3 0 0 1-2.121 3.675L13 13.908V15a.997.997 0 0 0 1 1h4a1 1 0 0 1 2 0v5a1 1 0 0 1-2 0v-3h-4a3 3 0 0 1-3-3v-.556l-3.501.939a3 3 0 0 1-3.675-2.122ZM16.571 6.74a1 1 0 0 0-1.226-.706a1 1 0 0 0-.706 1.224l.518 1.931a1 1 0 1 0 1.931-.517Zm-5.362 7.648l1.17-.313a1 1 0 0 0-1.17.313");
}
</style><path class="h4ha0clis"/>`,
		"fallback": "coolicons:security-camera-fill",
	});
}

export default Component;
