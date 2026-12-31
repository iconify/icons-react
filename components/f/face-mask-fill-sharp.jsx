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
		"content": `<style>.zawdvvbeg {
  fill: currentColor;
  d: path("M11.051 3.262a3 3 0 0 1 1.898 0l5.367 1.789A1 1 0 0 1 19 6a3.01 3.01 0 0 1 3 3v1a3.01 3.01 0 0 1-3 3c0 .239-.085.47-.241.651l-4.047 4.722a3.57 3.57 0 0 1-5.424 0l-4.047-4.722A1 1 0 0 1 5 13a3.01 3.01 0 0 1-3-3V9a3.01 3.01 0 0 1 3-3a1 1 0 0 1 .684-.949ZM4 9v1c0 .548.452.994 1 1V8a1.01 1.01 0 0 0-1 1m5-1a1 1 0 0 0 0 2h6a1 1 0 0 0 0-2Zm11 2V9a1.01 1.01 0 0 0-1-1v3a1.01 1.01 0 0 0 1-1m-10 2a1 1 0 0 0 0 2h4a1 1 0 0 0 0-2Z");
}
</style><path class="zawdvvbeg"/>`,
		"fallback": "coolicons:face-mask-fill-sharp",
	});
}

export default Component;
