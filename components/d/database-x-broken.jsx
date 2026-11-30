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
		"content": `<style>.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.k7by386ms {
  d: path("M16.2002 18.2L20.0002 22");
}

.owfysh-uj {
  d: path("M4 6C4 8.2091 7.5817 10 12 10C16.4183 10 20 8.2091 20 6C20 3.7909 16.4183 2 12 2C7.5817 2 4 3.7909 4 6Z");
}

.qr5lpsb8a {
  d: path("M20 12C20 13.2739 18.8089 14.4088 16.9531 15.1413");
}

.r5ced0b5b {
  d: path("M20.0002 18.2L16.2002 22");
}

.rvk1mkboz {
  d: path("M20 12V15.05");
}

.slv365_-o {
  d: path("M4 18V6");
}

.u-6m13q7s {
  d: path("M14.0887 15.8623C13.4228 15.9521 12.7226 16 12 16C7.5817 16 4 14.2091 4 12");
}

.w4trw0bya {
  d: path("M13.0502 21.9658C12.7065 21.9884 12.356 22 12 22C7.5817 22 4 20.2091 4 18");
}
</style><g class="hntgybcog"><path class="slv365_-o"/><path class="rvk1mkboz"/><path class="owfysh-uj"/><path class="qr5lpsb8a"/><path class="u-6m13q7s"/><path class="w4trw0bya"/><path class="k7by386ms"/><path class="r5ced0b5b"/></g>`,
		"fallback": "solar:database-x-broken",
	});
}

export default Component;
