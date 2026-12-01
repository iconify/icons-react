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
		"content": `<style>.ad31ihusp {
  fill: var(--svg-color--fff, #fff);
  d: path("M17.37 20.86a1.96 1.96 0 1 1-1.95-1.96a1.96 1.96 0 0 1 1.95 1.96");
}

.cu3ekrakm {
  fill: var(--svg-color--37719a, #37719a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.hb7nsn1em {
  fill: var(--svg-color--478cbf, #478cbf);
  d: path("M11.12 18.55v4.8l.65.23a.3.3 0 0 1 .18.25V25l1.33.43v-1.25a.27.27 0 0 1 .32-.26l2.27.43a.3.3 0 0 1 .22.26v1.3l1.98.27v-1.35a.3.3 0 0 1 .27-.26h3.33a.3.3 0 0 1 .27.26v1.35l1.98-.27v-1.3a.3.3 0 0 1 .21-.26l2.28-.43a.27.27 0 0 1 .32.26v1.24l1.32-.43v-1.17a.3.3 0 0 1 .18-.25l.45-.15v-4.88a19 19 0 0 0 1.22-1.74a14 14 0 0 0-1.8-2.35a18 18 0 0 0-1.77 1.03a9 9 0 0 0-.92-.75a11 11 0 0 0-.98-.64a20 20 0 0 0 .17-2.19a11 11 0 0 0-2.67-.91a19 19 0 0 0-.99 1.93a7 7 0 0 0-1.03-.08h-.02a7 7 0 0 0-1.04.08a19 19 0 0 0-.99-1.93a11 11 0 0 0-2.66.91a20 20 0 0 0 .17 2.2a11 11 0 0 0-.99.63a9 9 0 0 0-.9.75a18 18 0 0 0-1.79-1.03A14 14 0 0 0 9.9 16.8a19 19 0 0 0 1.21 1.74z");
}

.nrg225x7h {
  fill: var(--svg-color--37719a, #37719a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ovj6vqqgm {
  fill: var(--svg-color--fff, #fff);
  d: path("M20.02 23a.6.6 0 0 1-.63-.58v-1.8a.63.63 0 0 1 1.26 0v1.8a.6.6 0 0 1-.63.57m2.65-2.13a1.96 1.96 0 1 0 1.95-1.96a1.96 1.96 0 0 0-1.96 1.96");
}

.thsbk2xtr {
  fill: var(--svg-color--414042, #414042);
  d: path("M23.14 20.97a1.3 1.3 0 1 0 1.3-1.3a1.3 1.3 0 0 0-1.3 1.3");
}

.u7c4t6b-d {
  fill: var(--svg-color--414042, #414042);
  d: path("M16.9 20.97a1.3 1.3 0 1 1-1.3-1.3a1.3 1.3 0 0 1 1.3 1.3");
}

.zf67bmbjz {
  fill: var(--svg-color--478cbf, #478cbf);
  d: path("M28.59 24.02v1.18a.3.3 0 0 1-.19.26l-1.85.6a.3.3 0 0 1-.24-.04a.3.3 0 0 1-.11-.22v-1.28l-1.74.33v1.3a.3.3 0 0 1-.24.27l-2.51.35h-.04a.27.27 0 0 1-.27-.27v-1.39h-2.79v1.39a.27.27 0 0 1-.27.27h-.03l-2.52-.35a.3.3 0 0 1-.23-.26v-1.31l-1.75-.34v1.29a.3.3 0 0 1-.1.21a.3.3 0 0 1-.25.04l-1.85-.6a.3.3 0 0 1-.19-.25v-1.18l-1.15-.39a3 3 0 0 0-.08.75c0 3.08 4.34 5.46 9.7 5.48h.02c5.37-.02 9.72-2.4 9.72-5.48a3 3 0 0 0-.07-.68z");
}
</style><path class="cu3ekrakm"/><path class="nrg225x7h"/><path class="zf67bmbjz"/><path class="hb7nsn1em"/><path class="ad31ihusp"/><path class="u7c4t6b-d"/><path class="ovj6vqqgm"/><path class="thsbk2xtr"/>`,
		"fallback": "vscode-icons:folder-type-godot-opened",
	});
}

export default Component;
