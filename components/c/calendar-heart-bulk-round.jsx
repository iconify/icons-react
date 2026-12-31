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

.f51fukbzr {
  d: path("M9 5a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm8 0a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm3 3a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Zm-8 5.398a3.7 3.7 0 0 1 2.375-.898c1.468 0 2.625.986 2.625 2.5c-.001 1.964-2.294 3.6-3.871 4.52q-.335.198-.682.374a1 1 0 0 1-.894 0A15.4 15.4 0 0 1 9.4 18.55C8.297 17.722 7.001 16.492 7 15c0-1.514 1.157-2.5 2.625-2.5c.869 0 1.718.335 2.375.898m0 4.465q.726-.416 1.4-.913c.433-.325.855-.682 1.194-1.106c.182-.228.406-.538.406-.844c0-.395-.267-.5-.625-.5c-.623 0-1.205.397-1.481.947a1 1 0 0 1-1.788 0a1.7 1.7 0 0 0-.663-.712a1.6 1.6 0 0 0-.818-.235c-.358 0-.625.105-.625.5c0 .306.224.616.406.844c.339.424.761.781 1.194 1.106q.674.497 1.4.913");
}

.rovwibb1o {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 9a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22H8a5 5 0 0 1-5-5Z");
}
</style><g class="cuyn6tgcc"><path class="rovwibb1o"/><path class="f51fukbzr"/></g>`,
		"fallback": "coolicons:calendar-heart-bulk-round",
	});
}

export default Component;
