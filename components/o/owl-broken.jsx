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

.d3ouoqbxv {
  d: path("M11 11.7507L12 13.3507L13 11.7507");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.k1qnezbvd {
  d: path("M19.1954 13.0507C16.8003 14.1507 16.0003 16.1507 16.2003 18.732");
}

.k7ude1img {
  d: path("M14.7998 9.15076H14.7999");
}

.l82xghhvj {
  d: path("M17.2004 9.15067C17.2004 10.4762 16.1259 11.5507 14.8004 11.5507C13.4749 11.5507 12.4004 10.4762 12.4004 9.15067C12.4004 7.82517 13.4749 6.75067 14.8004 6.75067C16.1259 6.75067 17.2004 7.82517 17.2004 9.15067Z");
}

.sqzoogb2o {
  d: path("M4.80469 13.0507C7.19979 14.1507 7.99979 16.1507 7.79979 18.732");
}

.t05_atb5m {
  d: path("M14.7022 19.3832C13.8696 19.6336 12.9582 19.7507 11.9998 19.7507C9.1998 19.7507 6.7998 18.7507 5.5998 16.3507C4.4998 14.0507 4.5998 11.3507 5.4998 9.55069C5.4998 6.35069 5.1998 4.05069 6.1998 3.05069C6.9998 2.25069 8.7998 4.05069 9.9998 4.55069C11.1998 4.25069 12.7998 4.25069 13.9998 4.55069C15.1998 4.05069 16.9998 2.25069 17.7998 3.05069C18.7998 4.05069 18.4998 6.35069 18.4998 9.55069C19.3998 11.3507 19.4998 14.0507 18.3998 16.3507C18.1947 16.7609 17.9545 17.1302 17.6833 17.4606");
}

.v_93wsfyf {
  d: path("M9.2002 9.15076H9.2003");
}

.x33eg-tha {
  d: path("M11.5998 9.15067C11.5998 10.4762 10.5253 11.5507 9.1998 11.5507C7.8743 11.5507 6.7998 10.4762 6.7998 9.15067C6.7998 7.82517 7.8743 6.75067 9.1998 6.75067C10.5253 6.75067 11.5998 7.82517 11.5998 9.15067Z");
}

.z6in2fb9u {
  d: path("M9.7998 19.5161V21.1507");
}
</style><g class="hntgybcog"><path class="t05_atb5m"/><path class="x33eg-tha"/><path class="l82xghhvj"/><path class="v_93wsfyf"/><path class="k7ude1img"/><path class="d3ouoqbxv"/><path class="sqzoogb2o"/><path class="k1qnezbvd"/><path class="z6in2fb9u"/><path class="a10iqyb4h"/></g>`,
		"fallback": "solar:owl-broken",
	});
}

export default Component;
