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

.f--ieebgl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m18.875 13.875l-1.293 1.293a1 1 0 0 1-1.175.177a3.004 3.004 0 0 0-4.317 3.406A1 1 0 0 1 11.137 20a9.002 9.002 0 1 1 4.512-16.707a9 9 0 0 1 4.163 9.543a1 1 0 0 1-.439.638q-.27.174-.498.401");
}

.nil64oboo {
  d: path("M17.45 8.276A7.001 7.001 0 1 0 11 18a1 1 0 0 1 0 2a8.9 8.9 0 0 1-3.504-.708a8.9 8.9 0 0 1-2.86-1.928a9 9 0 0 1-.002-12.726a9.01 9.01 0 0 1 9.87-1.93A8.99 8.99 0 0 1 20 11a1 1 0 0 1-2 0a6.9 6.9 0 0 0-.55-2.724M12 10h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V7a1 1 0 0 1 2 0Zm5 8.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="f--ieebgl"/><path class="nil64oboo"/></g>`,
		"fallback": "coolicons:clock-check-bulk-sharp",
	});
}

export default Component;
