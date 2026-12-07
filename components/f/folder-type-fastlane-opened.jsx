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
		"content": `<style>.a79hy9bap {
  fill: var(--svg-color--7aa1dc, #7aa1dc);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.fwcswzbvo {
  fill: var(--svg-color--9032e9, #9032e9);
  d: path("M15.499 28.529a3.32 3.32 0 0 0 1.315-2.12l4.672-.046a1.332 1.332 0 1 0-.008-1.011l-5.748.01c.152.823-.144 1.77-.867 2.3a2.25 2.25 0 0 1-3.167-3.116l-.855-.664a3.329 3.329 0 0 0 4.658 4.644");
}

.h0vmvrb_f {
  fill: var(--svg-color--7aa1dc, #7aa1dc);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.rjch73bha {
  fill: var(--svg-color--00bcd4, #00bcd4);
  d: path("M8.729 19.743a3.32 3.32 0 0 0 2.426.614l1.48 4.428a1.318 1.318 0 0 0 .087 2.08a1.336 1.336 0 0 0 1.856-.283a1.329 1.329 0 0 0-.982-2.108l-1.78-5.463a2.34 2.34 0 0 1-2.456-.134a2.24 2.24 0 0 1-.506-3.139a2.235 2.235 0 0 1 2.496-.805l.361-1.011a3.32 3.32 0 0 0-3.726 1.18a3.32 3.32 0 0 0 .744 4.641");
}

.uywb5qfmf {
  fill: var(--svg-color--86c351, #86c351);
  d: path("M25.877 24.947a3.3 3.3 0 0 0-1.607-1.907l1.43-4.442q.152-.014.307-.061a1.336 1.336 0 0 0 .86-1.675a1.336 1.336 0 0 0-1.676-.853a1.332 1.332 0 0 0-.455 2.275l-1.805 5.458a2.34 2.34 0 0 1 1.914 1.538a2.253 2.253 0 0 1-3.96 2.029l-.893.604a3.32 3.32 0 0 0 3.73 1.212a3.32 3.32 0 0 0 2.153-4.18");
}

.vr2k4ubqm {
  fill: var(--svg-color--eb3d00, #eb3d00);
  d: path("M14.936 10.69a3.32 3.32 0 0 0 .191 2.499l-3.756 2.806a1.336 1.336 0 1 0 .603.82l4.652-3.423a2.34 2.34 0 0 1-.661-2.376a2.257 2.257 0 0 1 4.409.65l1.083.021a3.34 3.34 0 0 0-6.521-.997");
}

.wfqn0gbyg {
  fill: var(--svg-color--0a7bff, #0a7bff);
  d: path("M25.671 13.944a3.34 3.34 0 0 0-2.329.942l-3.824-2.737a1.336 1.336 0 0 0-1.3-1.65a1.34 1.34 0 1 0 .704 2.477l4.68 3.405a2.38 2.38 0 0 1 2.07-1.354a2.264 2.264 0 0 1 .718 4.413l.307 1.04a3.35 3.35 0 0 0-1.026-6.535");
}
</style><path class="a79hy9bap"/><path class="h0vmvrb_f"/><path class="wfqn0gbyg"/><path class="vr2k4ubqm"/><path class="rjch73bha"/><path class="uywb5qfmf"/><path class="fwcswzbvo"/>`,
		"fallback": "vscode-icons:folder-type-fastlane-opened",
	});
}

export default Component;
