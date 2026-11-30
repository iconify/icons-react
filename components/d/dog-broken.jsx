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
		"content": `<style>.ds1sezbch {
  d: path("M10.7998 13.2C10.7998 12.7 11.2998 12.5 11.9998 12.5C12.6998 12.5 13.1998 12.7 13.1998 13.2C13.1998 13.8 12.4998 14.4 11.9998 14.4C11.4998 14.4 10.7998 13.8 10.7998 13.2Z");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ifyfztj7i {
  d: path("M9.40039 10.2H9.40049");
}

.m1x-h2b5z {
  d: path("M17 6.5C19 6.5 21 8.2 21.4 11.2C21.7 13.4 20.6 15 19.2 15C18.2 15 17.5 14 17.3 12.6");
}

.m8nq8ccnf {
  d: path("M14.5996 10.2H14.5997");
}

.p1kusxb5z {
  d: path("M6.7002 10V14C6.7002 16.6648 8.0335 18.634 9.9939 19.4221");
}

.tkr4rbbgx {
  d: path("M13.999 19.4249C15.9634 18.6388 17.2999 16.6681 17.2999 14V10");
}

.ukifi6b_k {
  d: path("M12.0002 14.4V15.6M12.0002 15.6C12.0002 16.4 11.3002 17 10.5002 17C9.9002 17 9.4002 16.7 9.2002 16.3M12.0002 15.6C12.0002 16.4 12.7002 17 13.5002 17C14.1002 17 14.6002 16.7 14.8002 16.3");
}

.vj4d5_kig {
  d: path("M7 6.5C7 5 9 4.2 12 4.2C15 4.2 17 5 17 6.5");
}

.wijty0buk {
  d: path("M7.00044 6.5C5.00044 6.5 3.00044 8.2 2.60044 11.2C2.30044 13.4 3.40044 15 4.80044 15C5.80044 15 6.50044 14 6.70044 12.6");
}
</style><g class="hntgybcog"><path class="vj4d5_kig"/><path class="wijty0buk"/><path class="m1x-h2b5z"/><path class="p1kusxb5z"/><path class="tkr4rbbgx"/><path class="ds1sezbch"/><path class="ukifi6b_k"/><path class="ifyfztj7i"/><path class="m8nq8ccnf"/></g>`,
		"fallback": "solar:dog-broken",
	});
}

export default Component;
