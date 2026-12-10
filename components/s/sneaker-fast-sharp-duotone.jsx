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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.k9upnpjxk {
  fill: currentColor;
  d: path("M2.271 16.15C3.041 16.25 4.171 16.6 5.111 17.35C6.061 18.11 6.821 19.28 6.821 21V22L1.961 21.78C1.691 21.77 1.441 21.65 1.261 21.46C1.081 21.26 0.991 20.99 1.001 20.73L1.271 16.1C1.271 16.08 1.271 16.07 1.281 16.05V16.03L2.271 16.15ZM19.97 14.14C20.012 14.17 20.052 14.2 20.093 14.23L19.293 15.09L17.378 17.15L15.912 15.79L18.41 13.1L19.97 14.14Z");
  stroke: none;
}

.pkruj_brv {
  fill: currentColor;
  d: path("M15.862 12.8L13.331 15.54L11.863 14.18L14.392 11.44L15.862 12.8Z");
  stroke: none;
}

.vazhpqqhx {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M22.999 19.94C22.999 21.02 22.161 22 20.999 22H6.821C6.806 22 6.791 22 6.776 22L1.955 21.78C1.688 21.77 1.437 21.65 1.258 21.46C1.078 21.26 0.986 20.99 1.002 20.73L1.269 16.1C1.27 16.08 1.272 16.07 1.273 16.05L1.784 11.15C1.836 10.91 1.985 10.64 2.185 10.5C2.415 10.33 2.704 10.27 2.981 10.33L7.659 11.32L10.801 9.47L8.832 7.37L10.289 6L14.469 10.45C14.526 10.51 14.588 10.56 14.653 10.6L19.967 14.14C21.869 15.41 22.999 17.6 22.999 19.94Z");
  stroke: none;
}

.yj6k2jbmo {
  d: path("M1 3L9 3M1 7L6 7");
}

.z64aplejm {
  fill: currentColor;
  d: path("M16.662 11.94L15.865 12.8L14.397 11.44L14.974 10.82L16.662 11.94Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="vazhpqqhx"/><path class="k9upnpjxk"/><path class="pkruj_brv"/><path class="z64aplejm"/><path class="yj6k2jbmo"/></g>`,
		"fallback": "keyline-icons:sneaker-fast-sharp-duotone",
	});
}

export default Component;
