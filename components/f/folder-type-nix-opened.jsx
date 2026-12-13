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
		"content": `<style>.dl3a8fbic {
  fill: var(--svg-color--7ebae4, #7ebae4);
  fill-rule: evenodd;
  d: path("m17.86 17.23l-4.87 9.03l-1.14-2.07l1.31-2.42h-2.6L10 20.73l.57-1.05l3.72.01l1.33-2.46zm.37 7.22h9.75l-1.1 2.08l-2.62-.01l1.3 2.43l-.56 1.03h-1.13l-1.85-3.45h-2.66zm5.68-3.96l-4.88-9.04l2.24-.02l1.3 2.43l1.31-2.42h1.11l.57 1.06l-1.86 3.43l1.32 2.47z");
}

.nxveoziij {
  fill: var(--svg-color--5277c3, #5277c3);
  fill-rule: evenodd;
  d: path("m16.1 20.95l4.87 9.03l-2.24.02l-1.3-2.43l-1.31 2.42h-1.11l-.57-1.06l1.87-3.43l-1.33-2.47zm5.66-3.99h-9.74l1.1-2.08l2.61.01l-1.3-2.43l.56-1.03h1.14l1.84 3.45h2.66zm.38 7.25l4.87-9.04l1.14 2.07l-1.31 2.42h2.6L30 20.7l-.57 1.05l-3.72-.01l-1.33 2.46z");
}

.otvikc93f {
  fill: var(--svg-color--5b7499, #5b7499);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.vcnbyw_qy {
  fill: var(--svg-color--5b7499, #5b7499);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="otvikc93f"/><path class="vcnbyw_qy"/><path class="dl3a8fbic"/><path class="nxveoziij"/>`,
		"fallback": "vscode-icons:folder-type-nix-opened",
	});
}

export default Component;
