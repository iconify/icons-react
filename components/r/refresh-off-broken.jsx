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
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.d_cvu3b3c {
  d: path("M19.2545 6.99998C18.567 5.88178 17.6215 4.93678 16.5 4.24658");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.hnu0-2e3d {
  d: path("M20.3137 11V12.6667C20.3137 13.8938 20.0454 15.0589 19.5635 16.1079");
}

.k7gavrf5k {
  d: path("M4.6794 17C5.3809 18.1366 6.3499 19.0942 7.5 19.7872");
}

.k9icnybdr {
  d: path("M7.6853 4.2297C8.9635 3.4498 10.4683 3 12.0789 3C12.2201 3 12.3605 3.0035 12.5 3.0103");
}

.n_66lccls {
  d: path("M21.9999 12.6667L20.3137 11L18.6274 12.6667");
}

.r8kqko07y {
  d: path("M18.1931 18.1931C16.6485 19.9148 14.3937 21 11.8825 21C11.7543 21 11.6268 20.9972 11.5 20.9916");
}

.u2diuzmpy {
  d: path("M3.67979 13V11.3333C3.67979 9.20929 4.48069 7.27089 5.79919 5.79919");
}

.yqxot9bze {
  d: path("M2 11.3333L3.6798 13L5.3596 11.3333");
}
</style><g class="hntgybcog"><path class="u2diuzmpy"/><path class="k9icnybdr"/><path class="yqxot9bze"/><path class="d_cvu3b3c"/><path class="hnu0-2e3d"/><path class="r8kqko07y"/><path class="n_66lccls"/><path class="k7gavrf5k"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:refresh-off-broken",
	});
}

export default Component;
