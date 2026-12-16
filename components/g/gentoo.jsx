import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.biqg42bgx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M6.016 35.007c.008-1.561 1.354-3.743 3.274-5.716c1.28-1.323 2.582-2.486 5.421-4.863c-1.964-1.062-5.017-2.334-6.554-4.011c-.567-.622-1.596-2.024-1.399-3.895c.405-3.816 5.201-9.608 12.032-10.84c2.273-.412 4.877-.116 7.025.83c6.724 2.97 14.954 10.35 15.96 13.953c.353 1.272.287 3.288-.324 4.415c-.757 1.395-3.398 4.235-7.003 7.162C28.79 36.637 20.859 41.57 14.944 42.4c-1.913.267-3.87-.015-5.238-.773c-2.148-1.193-2.854-2.775-3.111-3.252c-.662-1.265-.581-2.87-.581-3.368");
}

.x8nxybblk {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.538 13.668c-3.132 4.766 4.541 6.228 5.718 5.355c5.064-3.741-4.342-7.46-5.718-5.355");
}
</style><path class="biqg42bgx"/><path class="x8nxybblk"/>`,
		"fallback": "arcticons:gentoo",
	});
}

export default Component;
