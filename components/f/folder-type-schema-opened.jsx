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
		"content": `<style>.bbmrx1bhj {
  width: 12px;
  height: 8.88px;
  x: 15.26px;
  y: 11.37px;
  ry: 2.35px;
}

.drybz-b1z {
  width: 3.47px;
  height: 3px;
  x: 19.53px;
  y: 25px;
  ry: 0.97px;
}

.jxs7_h6up {
  width: 13.22px;
  height: 3.37px;
  x: 16.45px;
  y: 24px;
  fill: none;
  stroke: var(--svg-color--ff7a21, #ff7a21);
  stroke-width: var(--svg-stroke-width--0-74px, 0.74px);
  rx: 0px;
  ry: 0.51px;
}

.kb_esabvd {
  fill: var(--svg-color--fca, #fca);
}

.kyp7fzomg {
  width: 12.73px;
  height: 6.6px;
  x: 16.64px;
  y: 20.45px;
  fill: none;
  stroke-width: var(--svg-stroke-width--2-37px, 2.37px);
  ry: 0.95px;
}

.m5ezkgpve {
  fill: var(--svg-color--ff7a21, #ff7a21);
}

.p8sri2w2r {
  fill: var(--svg-color--953c00, #953c00);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.so6g_ttku {
  fill: var(--svg-color--ff7a21, #ff7a21);
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.vw18n1bav {
  stroke: var(--svg-color--ff7a21, #ff7a21);
}

.warzo2blo {
  width: 3.47px;
  height: 3px;
  x: 25.79px;
  y: 25.01px;
  ry: 0.97px;
}

.xxoxgthnw {
  width: 9.3px;
  height: 2.03px;
  x: 16.61px;
  y: 14.99px;
  ry: 1.01px;
}

.y9f2_36ai {
  fill: var(--svg-color--953c00, #953c00);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.z3zjfsb-p {
  width: 2px;
  height: 7.75px;
  x: 20.26px;
  y: 17.49px;
  ry: 0.97px;
}

.z61z_fopb {
  width: 3.47px;
  height: 3px;
  x: 13.26px;
  y: 25.03px;
  ry: 0.97px;
}
</style><defs><clipPath id="SVGrO08zbPF"><rect class="jxs7_h6up"/></clipPath></defs><path class="p8sri2w2r"/><path class="y9f2_36ai"/><g class="kb_esabvd"><g transform="translate(-2.38 -1.05)scale(1.07896)" class="vw18n1bav"><rect clip-path="url(#SVGrO08zbPF)" transform="matrix(-1.05865 0 0 -1 45.67 49.29)" class="kyp7fzomg"/><g class="so6g_ttku"><rect class="z61z_fopb"/><rect class="drybz-b1z"/><rect class="warzo2blo"/></g></g><g transform="translate(-2.38 -1.05)scale(1.07896)"><g class="m5ezkgpve"><rect class="z3zjfsb-p"/><rect class="bbmrx1bhj"/></g><rect class="xxoxgthnw"/></g></g>`,
		"fallback": "vscode-icons:folder-type-schema-opened",
	});
}

export default Component;
