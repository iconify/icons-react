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
		"content": `<style>.c5loynb4b {
  d: path("M20 12C20 14.2091 16.4183 16 12 16C7.5817 16 4 14.2091 4 12");
}

.e_1vcccgz {
  d: path("M20 12V15.4");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.mm89-227h {
  d: path("M15.5 20.35L17.1 21.95L20 18.55");
}

.owfysh-uj {
  d: path("M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6C20 3.7909 16.4183 2 12 2C7.5817 2 4 3.7909 4 6Z");
}

.slv365_-o {
  d: path("M4 18V6");
}

.zh5rx8b7k {
  d: path("M12.8045 21.98C12.5399 21.9932 12.2716 22 12 22C7.5817 22 4 20.2091 4 18");
}
</style><g class="hntgybcog"><path class="slv365_-o"/><path class="e_1vcccgz"/><path class="owfysh-uj"/><path class="c5loynb4b"/><path class="zh5rx8b7k"/><path class="mm89-227h"/></g>`,
		"fallback": "solar:database-check-broken",
	});
}

export default Component;
