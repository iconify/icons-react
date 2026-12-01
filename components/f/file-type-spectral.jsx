import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.bby_9gbdc {
  cx: 63.06px;
  cy: 46.93px;
  r: 8.26px;
}

.c7k1bib5q {
  cx: 27.66px;
  cy: 46.61px;
  r: 5.56px;
}

.c9g8o2uxn {
  cx: 97.25px;
  cy: 80.35px;
  r: 5.56px;
}

.dea02qbes {
  cx: 45.22px;
  cy: 64.75px;
  r: 8.26px;
}

.ff82f0b-m {
  cx: 98.26px;
  cy: 48.64px;
  r: 4.66px;
}

.i48igbbsw {
  cx: 81.86px;
  cy: 63.25px;
  r: 8.26px;
}

.jf-25imqz {
  cx: 63.06px;
  cy: 81.12px;
  r: 8.26px;
}

.jfxv96bms {
  fill: var(--svg-color--8c4a8c, #8c4a8c);
}

.jwx9gy8js {
  cx: 45.22px;
  cy: 30.56px;
  r: 8.26px;
}

.oc13q3bey {
  cx: 27.83px;
  cy: 81.28px;
  r: 4.66px;
}

.rwelt9bao {
  cx: 63.06px;
  cy: 115.31px;
  r: 8.26px;
}

.tnrf5wd1x {
  d: path("M61.07 12.74h3.99v102.57h-3.99zM43.22 30.56h3.99v34.19h-3.99zm36.65 32.69h3.99v34.19h-3.99z");
}

.ux1swh9rx {
  cx: 63.06px;
  cy: 12.74px;
  r: 8.26px;
}

.vs8u1mg-y {
  cx: 80.4px;
  cy: 29.83px;
  r: 5.56px;
}

.xie8dcced {
  cx: 11.06px;
  cy: 63.43px;
  r: 2.67px;
}

.ynvzh6nrh {
  cx: 116.06px;
  cy: 64.45px;
  r: 2.67px;
}

.z90sr-lch {
  cx: 81.86px;
  cy: 97.44px;
  r: 8.26px;
}

.zme51mbpx {
  cx: 46.69px;
  cy: 98.2px;
  r: 5.56px;
}
</style><g transform="translate(1.06 .95)scale(.23512)" class="jfxv96bms"><path class="tnrf5wd1x"/><circle class="ux1swh9rx"/><circle class="bby_9gbdc"/><circle class="jf-25imqz"/><circle class="rwelt9bao"/><circle class="jwx9gy8js"/><circle class="dea02qbes"/><circle class="i48igbbsw"/><circle class="z90sr-lch"/><circle class="vs8u1mg-y"/><circle class="zme51mbpx"/><circle class="c9g8o2uxn"/><circle class="c7k1bib5q"/><circle class="ff82f0b-m"/><circle class="oc13q3bey"/><circle class="xie8dcced"/><circle class="ynvzh6nrh"/></g>`,
		"fallback": "vscode-icons:file-type-spectral",
	});
}

export default Component;
