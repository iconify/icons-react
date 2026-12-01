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
		"content": `<style>.bcahw79mn {
  fill: var(--svg-color--f25c19, #f25c19);
  d: path("M19.4 27.28L8.9 29.9h5.25z");
}

.cj1_mbkri {
  fill: var(--svg-color--f68712, #f68712);
  d: path("m19.4 11.53l-7.87 7.87l7.87 7.88l7.88-7.88z");
}

.e_jrnbc8i {
  fill: var(--svg-color--f89c0e, #f89c0e);
  d: path("m8.9 29.9l2.63-10.5l7.87 7.88z");
}

.hps-6rb5q {
  fill: var(--svg-color--dbab7b, #dbab7b);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.k3qhfubsf {
  fill: var(--svg-color--f1471d, #f1471d);
  d: path("M27.28 19.4L29.9 8.9v5.25zm0 0l2.62 10.5v-5.25z");
}

.uqnnjob6i {
  fill: var(--svg-color--fff200, #fff200);
  d: path("M11.53 19.4L8.9 29.9v-5.25zm0 0L8.9 8.9v5.25z");
}

.uzxr3qb6z {
  fill: var(--svg-color--f47216, #f47216);
  d: path("m29.9 8.9l-2.62 10.5l-7.88-7.87z");
}

.v44g6flvg {
  fill: var(--svg-color--fbc707, #fbc707);
  d: path("M19.4 11.53L8.9 8.9h5.25zm0 0L29.9 8.9h-5.25z");
}

.vdbs06b-i {
  fill: var(--svg-color--f68712, #f68712);
  d: path("m19.4 27.28l10.5 2.62h-5.25z");
}

.w9wp0b6bv {
  fill: var(--svg-color--dbab7b, #dbab7b);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.whqmiwrum {
  fill: var(--svg-color--fab20b, #fab20b);
  d: path("m8.9 8.9l10.5 2.63l-7.87 7.87z");
}

.xu0cj2uku {
  fill: var(--svg-color--f25c19, #f25c19);
  d: path("m29.9 29.9l-10.5-2.62l7.88-7.88z");
}
</style><path class="hps-6rb5q"/><path class="w9wp0b6bv"/><path class="cj1_mbkri"/><path class="whqmiwrum"/><path class="uzxr3qb6z"/><path class="xu0cj2uku"/><path class="e_jrnbc8i"/><path class="v44g6flvg"/><path class="vdbs06b-i"/><path class="bcahw79mn"/><path class="uqnnjob6i"/><path class="k3qhfubsf"/>`,
		"fallback": "vscode-icons:folder-type-haxelib-opened",
	});
}

export default Component;
