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
		"content": `<style>.au-qmz5mz {
  fill: var(--svg-color--ccda91, #ccda91);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.i6q0n3bts {
  fill: var(--svg-color--aac148, #aac148);
  d: path("M26.33 15.56H15.5a.44.44 0 0 0-.44.43v9.1a.44.44 0 0 0 .44.43h1.93v3.07a1.3 1.3 0 0 0 1.3 1.29a1.3 1.3 0 0 0 1.28-1.3v-3.06h1.8v3.07a1.3 1.3 0 0 0 1.29 1.28a1.3 1.3 0 0 0 1.28-1.28v-3.07h1.96a.44.44 0 0 0 .44-.43v-9.1a.44.44 0 0 0-.44-.43m-13.12 0a1.3 1.3 0 0 0-1.29 1.28v5.23a1.3 1.3 0 0 0 1.3 1.29a1.3 1.3 0 0 0 1.28-1.29v-5.23a1.3 1.3 0 0 0-1.29-1.29m15.4 0a1.3 1.3 0 0 0-1.3 1.3v5.22a1.3 1.3 0 0 0 1.3 1.29a1.3 1.3 0 0 0 1.28-1.29v-5.23a1.3 1.3 0 0 0-1.28-1.29m-13.03-.63h10.64a.44.44 0 0 0 .43-.53a6 6 0 0 0-2.87-3.9l.9-1.65a.23.23 0 0 0-.4-.22l-.9 1.65a6 6 0 0 0-4.95 0l-.92-1.65a.23.23 0 1 0-.4.22l.91 1.64a6 6 0 0 0-2.87 3.91a.44.44 0 0 0 .43.53m8.5-2.45a.5.5 0 1 1-.5-.5a.5.5 0 0 1 .5.5m-5.87-.5a.5.5 0 1 1-.5.5a.5.5 0 0 1 .5-.5");
}

.te4vc5a4w {
  fill: var(--svg-color--ccda91, #ccda91);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}
</style><path class="au-qmz5mz"/><path class="te4vc5a4w"/><path class="i6q0n3bts"/>`,
		"fallback": "vscode-icons:folder-type-android-opened",
	});
}

export default Component;
