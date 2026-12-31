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
		"content": `<style>.af4cshbiu {
  d: path("M12 11.398a3.7 3.7 0 0 1 2.375-.898c1.468 0 2.625.986 2.625 2.5c-.001 1.964-2.294 3.6-3.871 4.52q-.335.198-.682.374a1 1 0 0 1-.894 0A15.4 15.4 0 0 1 9.4 16.55C8.297 15.722 7.001 14.492 7 13c0-1.514 1.157-2.5 2.625-2.5c.869 0 1.718.335 2.375.898m0 4.465q.726-.416 1.4-.913c.433-.325.855-.682 1.194-1.106c.182-.228.406-.538.406-.844c0-.395-.267-.5-.625-.5c-.623 0-1.205.397-1.481.947a1 1 0 0 1-1.788 0a1.7 1.7 0 0 0-.663-.712a1.6 1.6 0 0 0-.818-.235c-.358 0-.625.105-.625.5c0 .306.224.616.406.844c.339.424.761.781 1.194 1.106q.674.497 1.4.913");
}

.ai237mb3y {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M20.659 9.247c.217.19.341.465.341.753v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0Z");
}

.cuyn6tgcc {
  fill: currentColor;
}
</style><g class="cuyn6tgcc"><path class="ai237mb3y"/><path class="af4cshbiu"/></g>`,
		"fallback": "coolicons:house-heart-bulk-sharp",
	});
}

export default Component;
