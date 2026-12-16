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
		"content": `<style>.cs296bbsm {
  fill: var(--svg-color--bf8e55, #bf8e55);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 4.2h-8.2l1.1-2.1h7.1z");
}

.dh60a7r8y {
  fill: var(--svg-color--ffe490, #ffe490);
  d: path("m18.83 23.34l-6.66-6.68h6.67zm7.19-3.38l-5.32-5.32h5.32zm.62 9.43l-6.05-6.05h6.05z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.its5afbjq {
  fill: var(--svg-color--ffca20, #ffca20);
  d: path("M17.27 10h3.78l2.89 2.89h-6.67z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.jwd_iy46l {
  fill: var(--svg-color--ffc737, #ffc737);
  d: path("m18.83 29.97l-8.03-8.04h8.03z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.lwj7jvbiy {
  fill: var(--svg-color--f9a040, #f9a040);
  d: path("m27.37 26l-6.66-6.66h6.66z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.n1lknct5d {
  fill: var(--svg-color--ffca20, #ffca20);
  d: path("m28.61 18.64l-6.67-6.67h6.67z");
  opacity: var(--svg-opacity--0-7, 0.7);
}

.nwxihybuv {
  fill: var(--svg-color--ffcf39, #ffcf39);
  d: path("m20.7 14.64l6.59 6.59H20.7z");
  opacity: var(--svg-opacity--0-9, 0.9);
}

.ny29j4blr {
  fill: var(--svg-color--fcbc7c, #fcbc7c);
  d: path("M18.83 15.31L13.53 10h5.31z");
  opacity: var(--svg-opacity--0-9, 0.9);
}

.p9mzeaboe {
  fill: var(--svg-color--f9a040, #f9a040);
  d: path("M20.62 23.34L27.29 30h-6.67z");
  opacity: var(--svg-opacity--0-8, 0.8);
}

.sqltnrbof {
  fill: var(--svg-color--ffcf39, #ffcf39);
  d: path("M17.49 16.66L10.82 10h8.01v6.66zm5.85 6.68L30.01 30h-6.67z");
  opacity: var(--svg-opacity--0-9, 0.9);
}
</style><path class="cs296bbsm"/><path class="n1lknct5d"/><path class="its5afbjq"/><path class="sqltnrbof"/><path class="dh60a7r8y"/><path class="ny29j4blr"/><path class="p9mzeaboe"/><path class="lwj7jvbiy"/><path class="nwxihybuv"/><path class="jwd_iy46l"/>`,
		"fallback": "vscode-icons:folder-type-flow",
	});
}

export default Component;
