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
		"content": `<style>.a--if_bjf {
  fill: var(--svg-color--afadd6, #afadd6);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.ce528z22f {
  fill: var(--svg-color--afadd6, #afadd6);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.e_tort24k {
  d: path("M0 15V0h105v15zM340 0h-15v105h15z");
}

.i1fvt3bsr {
  fill: var(--svg-color--d3ddf7, #d3ddf7);
  d: path("M195 43h105v105H195z");
}

.j2lt9vddy {
  d: path("M0 0h15v105H0z");
}

.jnmt20m8x {
  d: path("M340 15V0H235v15zm0 356h-15V266h15z");
}

.k3ep5x-nr {
  cx: 78px;
  cy: 253px;
  r: 75px;
  fill: var(--svg-color--e83683, #e83683);
}

.ns0g389ml {
  fill: var(--svg-color--3731aa, #3731aa);
}

.qq40m9i6f {
  fill: var(--svg-color--2ec4b6, #2ec4b6);
  d: path("M177 208h120v120H177z");
}

.t0vo59bdw {
  fill: var(--svg-color--3731aa, #3731aa);
  d: path("m147 28l75 150H72z");
}

.w2t5s8fqk {
  fill: var(--svg-color--fff3e6, #fff3e6);
  d: path("M72 178h150v150H72z");
}

.wa9trx_jq {
  d: path("M340 356v15H235v-15z");
}

.xvnmgbbnc {
  fill: var(--svg-color--cf6, #cf6);
  d: path("M110 43L43 173V43z");
}
</style><path class="a--if_bjf"/><path class="ce528z22f"/><g transform="translate(11.64 10)scale(.0539)"><path class="w2t5s8fqk"/><path class="qq40m9i6f"/><path class="i1fvt3bsr"/><path class="t0vo59bdw"/><circle class="k3ep5x-nr"/><path class="xvnmgbbnc"/><g class="ns0g389ml"><path class="j2lt9vddy"/><path class="e_tort24k"/><path class="jnmt20m8x"/><path class="wa9trx_jq"/></g></g>`,
		"fallback": "vscode-icons:folder-type-cnab-opened",
	});
}

export default Component;
