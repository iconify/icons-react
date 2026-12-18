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
		"content": `<style>.flz8mqbuo {
  fill: currentColor;
  d: path("M19.5492 15.3739L20.4196 17.5804L22.6261 18.4508C22.8518 18.5397 23 18.7576 23 19C23 19.2424 22.8518 19.4603 22.6261 19.5492L20.4196 20.4196L19.5492 22.6261C19.4603 22.8518 19.2424 23 19 23C18.7576 23 18.5397 22.8518 18.4508 22.6261L17.5804 20.4196L15.3739 19.5492C15.1482 19.4603 15 19.2424 15 19C15 18.7576 15.1482 18.5397 15.3739 18.4508L17.5804 17.5804L18.4508 15.3739C18.5397 15.1482 18.7576 15 19 15C19.2424 15 19.4603 15.1482 19.5492 15.3739Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.hz6lx2bow {
  d: path("M18 13L18 8L12 2L2 2L2 22L13 22M12 2L12 8L18 8M5 13H11M5 17H13");
}

.z31iwsk7d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7.2746 5.6869L7.7098 6.7902L8.8131 7.2254C8.9259 7.2698 9 7.3788 9 7.5C9 7.6212 8.9259 7.7302 8.8131 7.7746L7.7098 8.2098L7.2746 9.3131C7.2302 9.4259 7.1212 9.5 7 9.5C6.8788 9.5 6.7698 9.4259 6.7254 9.3131L6.2902 8.2098L5.1869 7.7746C5.0741 7.7302 5 7.6212 5 7.5C5 7.3788 5.0741 7.2698 5.1869 7.2254L6.2902 6.7902L6.7254 5.6869C6.7698 5.5741 6.8788 5.5 7 5.5C7.1212 5.5 7.2302 5.5741 7.2746 5.6869Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="hz6lx2bow"/><path class="flz8mqbuo"/><path class="z31iwsk7d"/></g>`,
		"fallback": "keyline-icons:file-text-sparkles-sharp-two-tone",
	});
}

export default Component;
