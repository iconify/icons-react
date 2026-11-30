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
		"content": `<style>.bao-kfjxk {
  d: path("M9.5 13.5C9.5 14.0523 9.2761 14.5 9 14.5C8.7239 14.5 8.5 14.0523 8.5 13.5C8.5 12.9477 8.7239 12.5 9 12.5C9.2761 12.5 9.5 12.9477 9.5 13.5Z");
}

.daxxuk91k {
  d: path("M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C21.9921 13.3735 22.0002 14.0697 22.0003 15.4524");
}

.ez-pakbuc {
  d: path("M12 5V9");
}

.h2q746uld {
  d: path("M9 9.0045C9.4269 9 9.8921 9 10.4 9H13.6C16.617 9 18.1255 9 19.0627 9.9519C19.6369 10.5351 19.8594 11.336 19.9455 12.5735C19.9864 13.1603 19.9966 13.8452 19.9991 14.6516");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.oh8jhlb_e {
  d: path("M13.5 3.5C13.5 4.3284 12.8284 5 12 5C11.1716 5 10.5 4.3284 10.5 3.5C10.5 2.6716 11.1716 2 12 2C12.8284 2 13.5 2.6716 13.5 3.5Z");
}

.pwdaeoc-i {
  d: path("M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z");
}

.tirnpl0ut {
  d: path("M15.442 21.9887C14.8993 22 14.289 22 13.6 22H10.4C7.383 22 5.8745 22 4.9373 21.0481C4.3631 20.4649 4.1406 19.664 4.0545 18.4265C4 17.644 4 16.6869 4 15.5C4 14.3131 4 13.356 4.0545 12.5735C4.1313 11.4697 4.3166 10.7132 4.7632 10.1488");
}

.uda7b5bst {
  d: path("M19.8999 17.8V22");
}

.xshic_xpg {
  d: path("M9 18C9.8504 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18");
}

.y2bqy5bur {
  d: path("M17.7998 19.9H21.9998");
}

.z3ks8qgry {
  d: path("M4.0545 18.4262C3.4796 18.3663 3.061 18.2576 2.7322 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.7322 12.9391C3.061 12.7418 3.4796 12.6331 4.0545 12.5732");
}
</style><g class="hntgybcog"><path class="daxxuk91k"/><path class="z3ks8qgry"/><path class="h2q746uld"/><path class="tirnpl0ut"/><path class="oh8jhlb_e"/><path class="ez-pakbuc"/><path class="xshic_xpg"/><path class="pwdaeoc-i"/><path class="bao-kfjxk"/><path class="y2bqy5bur"/><path class="uda7b5bst"/></g>`,
		"fallback": "solar:bot-plus-broken",
	});
}

export default Component;
