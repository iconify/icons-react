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
		"content": `<style>.dqbqzpb5i {
  fill: var(--svg-color--59c2f2, #59c2f2);
  d: path("M12.12 23.02v-10.9a4.03 4.03 0 0 0 5.56 0v10.9l-.39.36a3.47 3.47 0 0 1-4.79 0Zm1.1-6.46h3.34v-1.1h-3.33Zm1.68 11.12a4.6 4.6 0 0 1-2.78-.97v2.08a4.03 4.03 0 0 0 5.56 0V26.7a4.6 4.6 0 0 1-2.78.97");
}

.hpxetk_2g {
  fill: var(--svg-color--8abf4f, #8abf4f);
  d: path("m23.4 25.6l.39-.36v-.75a4.5 4.5 0 0 1-5.56 0v.75l.38.37a3.47 3.47 0 0 0 4.8 0");
}

.km-q24byx {
  fill: var(--svg-color--b533a5, #b533a5);
  d: path("m29.52 25.6l.38-.36v-.75a4.5 4.5 0 0 1-5.56 0v.75l.39.37a3.47 3.47 0 0 0 4.79 0");
}

.l_ix17bxc {
  fill: var(--svg-color--b533a5, #b533a5);
  d: path("M24.34 23.02v-10.9a4.03 4.03 0 0 0 5.56 0v10.9l-.38.36a3.47 3.47 0 0 1-4.8 0Zm1.11-6.46h3.34v-1.1h-3.34Zm1.67 11.12a4.6 4.6 0 0 1-2.78-.97v2.08a4.03 4.03 0 0 0 5.56 0V26.7a4.6 4.6 0 0 1-2.78.97");
}

.qepe8qncw {
  fill: var(--svg-color--59c2f2, #59c2f2);
  d: path("m12.5 25.6l-.38-.36v-.75a4.5 4.5 0 0 0 5.56 0v.75l-.39.37a3.47 3.47 0 0 1-4.79 0");
}

.r30rs97_o {
  fill: var(--svg-color--8abf4f, #8abf4f);
  d: path("M18.23 23.02v-10.9a4.03 4.03 0 0 0 5.56 0v10.9l-.39.36a3.47 3.47 0 0 1-4.79 0Zm1.11-6.46h3.34v-1.1h-3.34Zm1.67 11.12a4.6 4.6 0 0 1-2.78-.97v2.08a4.03 4.03 0 0 0 5.56 0V26.7a4.6 4.6 0 0 1-2.78.97");
}

.txydsggrc {
  fill: var(--svg-color--dda27a, #dda27a);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.wdt4xvx9d {
  fill: var(--svg-color--dda27a, #dda27a);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="wdt4xvx9d"/><path class="txydsggrc"/><path class="qepe8qncw"/><path class="dqbqzpb5i"/><path class="hpxetk_2g"/><path class="r30rs97_o"/><path class="km-q24byx"/><path class="l_ix17bxc"/>`,
		"fallback": "vscode-icons:folder-type-library-opened",
	});
}

export default Component;
