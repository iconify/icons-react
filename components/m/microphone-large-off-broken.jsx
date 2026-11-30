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

.ep16tabov {
  d: path("M3 11V13C3 17.9706 7.0294 22 12 22");
}

.fuo77ic7k {
  d: path("M16.7132 16.7132C15.6145 18.106 13.9116 19 12 19C8.6863 19 6 16.3137 6 13V7.99998C6 7.39378 6.0899 6.80858 6.2571 6.25708");
}

.fvun-abzf {
  d: path("M10 6.5C10 6.5 10.4727 6 12 6C13.5273 6 14 6.5 14 6.5");
}

.gj-8hybwq {
  d: path("M18.0002 8V13C18.0002 13.4763 17.9447 13.9397 17.8398 14.384");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.jq-0r4bjd {
  d: path("M12.4727 9.01733C13.6268 9.10543 13.9998 9.50003 13.9998 9.50003");
}

.vaqp89hxx {
  d: path("M7.49414 4.0382C8.59374 2.7886 10.2049 2 12.0003 2C13.7773 2 15.3739 2.7725 16.4725 4");
}

.w07vqsbnz {
  d: path("M18.8444 18.8444C18.0594 19.7629 17.0927 20.5215 16 21.0645");
}

.y1h8v29-u {
  d: path("M21.0007 11V13C21.0007 14.3325 20.7111 15.5974 20.1914 16.7351");
}
</style><g class="hntgybcog"><path class="gj-8hybwq"/><path class="fuo77ic7k"/><path class="vaqp89hxx"/><path class="fvun-abzf"/><path class="jq-0r4bjd"/><path class="y1h8v29-u"/><path class="w07vqsbnz"/><path class="ep16tabov"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:microphone-large-off-broken",
	});
}

export default Component;
