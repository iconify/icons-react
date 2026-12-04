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
		"content": `<style>.faflkl25d {
  width: 12.28px;
  height: 2px;
  x: -19.73px;
  y: 10.28px;
  ry: 1px;
}

.fv5-m3b8y {
  width: 7.67px;
  height: 2px;
  x: 12.16px;
  y: 8px;
  ry: 1px;
}

.g9fww2bov {
  width: 4.72px;
  height: 2px;
  x: 3.79px;
  y: 13.05px;
  ry: 1px;
}

.htxltrbmh {
  width: 12.28px;
  height: 2px;
  x: -24.89px;
  y: -5.31px;
  ry: 1px;
}

.ixmtvxbnj {
  width: 9.42px;
  height: 2px;
  x: 11.29px;
  y: 25px;
  ry: 1px;
}

.k0byrybxg {
  fill: var(--svg-color--755838, #755838);
}

.m3c1wvbur {
  width: 6.55px;
  height: 2px;
  x: 20.88px;
  y: 9.42px;
  ry: 1px;
}

.n3gi4bbxa {
  width: 4.72px;
  height: 2px;
  x: -24.73px;
  y: -1.72px;
  ry: 1px;
}

.ncuqn69xa {
  width: 12.28px;
  height: 2px;
  x: -29.49px;
  y: -19.96px;
  ry: 1px;
}

.pacfdjgjt {
  width: 6.55px;
  height: 2px;
  x: 4.86px;
  y: 9.46px;
  ry: 1px;
}

.ps04e9b0y {
  width: 2px;
  height: 22px;
  x: 15px;
  y: 4px;
  ry: 0.92px;
}

.qsvo0pyor {
  fill: none;
  stroke: var(--svg-color--755838, #755838);
  stroke-width: var(--svg-stroke-width--1-7px, 1.7px);
}

.r_h4czb5i {
  width: 12.28px;
  height: 2px;
  x: -14.97px;
  y: 24.88px;
  ry: 1px;
}

.zs5eqfb9e {
  d: path("M3.49 20.26a4.8 4.8 0 0 0 3.19 1.2a4.8 4.8 0 0 0 3.01-1.1");
}
</style><g transform="translate(-2.62 -2.16)scale(1.17173)"><g class="k0byrybxg"><rect class="ps04e9b0y"/><rect class="ixmtvxbnj"/><rect class="fv5-m3b8y"/><rect transform="rotate(332.68)" class="g9fww2bov"/><rect transform="rotate(27.32)scale(-1 1)" class="n3gi4bbxa"/><rect class="pacfdjgjt"/><rect transform="rotate(287.75)" class="r_h4czb5i"/><rect transform="rotate(72.25)scale(-1 1)" class="ncuqn69xa"/><rect class="m3c1wvbur"/></g><use href="#SVGUi8C6cRp" transform="rotate(358.15 38.12 -508.6)" class="qsvo0pyor"/><g class="k0byrybxg"><rect transform="rotate(287.75)" class="faflkl25d"/><rect transform="rotate(72.25)scale(-1 1)" class="htxltrbmh"/></g><use href="#SVGUi8C6cRp" transform="rotate(358.15 33 -33.02)" class="qsvo0pyor"/></g><defs><path id="SVGUi8C6cRp" class="zs5eqfb9e"/></defs>`,
		"fallback": "vscode-icons:file-type-license",
	});
}

export default Component;
