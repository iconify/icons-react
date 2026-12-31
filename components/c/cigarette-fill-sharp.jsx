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
		"content": `<style>.ezr2xibwi {
  fill: currentColor;
  d: path("M13.447 4.106c.932.466 1.678 1.305 1.678 2.394s-.746 1.928-1.678 2.394c-.204.103-.572.338-.572.606s.368.503.572.606a1 1 0 1 1-.894 1.788c-.932-.466-1.678-1.305-1.678-2.394s.746-1.928 1.678-2.394c.204-.103.572-.338.572-.606s-.368-.503-.572-.606a1 1 0 1 1 .894-1.788m6 0c.932.466 1.678 1.305 1.678 2.394s-.746 1.928-1.678 2.394c-.204.103-.572.338-.572.606s.368.503.572.606a.999.999 0 1 1-.894 1.788c-.932-.466-1.678-1.305-1.678-2.394s.746-1.928 1.678-2.394c.204-.103.572-.338.572-.606s-.368-.503-.572-.606a1 1 0 1 1 .894-1.788M7 14v6H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Zm2 6v-6h12a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1Z");
}
</style><path class="ezr2xibwi"/>`,
		"fallback": "coolicons:cigarette-fill-sharp",
	});
}

export default Component;
