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
		"content": `<style>.a10iqyb4h {
  d: path("M14.2002 19.5161V21.1507");
}

.gfm7a99cj {
  d: path("M11 11.7507L12 13.3507L13 11.7507M4.80469 13.0507C7.19979 14.1507 7.99979 16.1507 7.79979 18.732M19.1945 13.0507C16.7994 14.1507 15.9994 16.1507 16.1994 18.732M11.6008 9.15073C11.6008 10.4762 10.5263 11.5507 9.20078 11.5507C7.87528 11.5507 6.80078 10.4762 6.80078 9.15073C6.80078 7.82523 7.87528 6.75073 9.20078 6.75073C10.5263 6.75073 11.6008 7.82523 11.6008 9.15073ZM17.2004 9.15073C17.2004 10.4762 16.1259 11.5507 14.8004 11.5507C13.4749 11.5507 12.4004 10.4762 12.4004 9.15073C12.4004 7.82523 13.4749 6.75073 14.8004 6.75073C16.1259 6.75073 17.2004 7.82523 17.2004 9.15073Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.h_5eedbaq {
  d: path("M9.2002 9.15076H9.2003");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ikz7fwg2c {
  d: path("M14.7998 9.15076H14.7999");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.mm8pjabak {
  d: path("M5.4998 9.55069C5.4998 6.35069 5.1998 4.05069 6.1998 3.05069C6.9998 2.25069 8.7998 4.05069 9.9998 4.55069C11.1998 4.25069 12.7998 4.25069 13.9998 4.55069C15.1998 4.05069 16.9998 2.25069 17.7998 3.05069C18.7998 4.05069 18.4998 6.35069 18.4998 9.55069C19.3998 11.3507 19.4998 14.0507 18.3998 16.3507C17.1998 18.7507 14.7998 19.7507 11.9998 19.7507C9.1998 19.7507 6.7998 18.7507 5.5998 16.3507C4.4998 14.0507 4.5998 11.3507 5.4998 9.55069Z");
}

.z6in2fb9u {
  d: path("M9.7998 19.5161V21.1507");
}
</style><g class="hntgybcog"><path class="mm8pjabak"/><path class="z6in2fb9u"/><path class="a10iqyb4h"/><path class="h_5eedbaq"/><path class="ikz7fwg2c"/><path class="gfm7a99cj"/></g>`,
		"fallback": "solar:owl-line-duotone",
	});
}

export default Component;
