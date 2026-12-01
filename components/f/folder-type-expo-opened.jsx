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
		"content": `<style>.d_9x0pemn {
  fill: var(--svg-color--abb4d9, #abb4d9);
  fill-rule: evenodd;
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.flznhbbzd {
  fill: var(--svg-color--fff, #fff);
  d: path("m11.85 23.19l5.71-10.89l5.62-3.01l1.68.84l-5.6 3.16l5.78 17.35l-1.86-1.08l-4.32-9.96l-5.67 4.3Z");
}

.mff_mlbpk {
  fill: var(--svg-color--4630eb, #4630eb);
  d: path("M30.09 17.52a1.9 1.9 0 0 0-3.27.24a1.7 1.7 0 0 0 .33 1.93a2.8 2.8 0 0 0 2.94-2.17m-5.67-7.42l-1.22-.67l-5.3 2.95l.43.22l.8.43l1.45-.8zm.49-.2a.2.2 0 0 1 .13.13l1.77 5.23a.17.17 0 0 1-.08.23a3.4 3.4 0 0 0-1.66 3.91a3.6 3.6 0 0 0 3.87 2.55a.2.2 0 0 1 .22.13l1.83 5.37a.2.2 0 0 1-.08.24l-5.63 3.3h-.09a.2.2 0 0 1-.15-.02l-1.97-1.24l-.09-.08l-3.86-8.87l-5.87 3.34l-.04.02a.2.2 0 0 1-.19-.01l-1.33-.76a.2.2 0 0 1-.09-.26l5.7-10.83a.2.2 0 0 1 .1-.08l5.69-3.17a.2.2 0 0 1 .2 0Zm-7.06 2.91l-.28-.14l-5.5 10.47l1 .57l4.74-6.2a.2.2 0 0 1 .2-.09a.2.2 0 0 1 .17.13l5.16 11.9l1.39.85l-5.55-16.22l-.23-.67l-1.1-.61Zm8.5 6.25a2.14 2.14 0 0 1 1.06-2.45a2.3 2.3 0 0 1 2.74.34a2.14 2.14 0 0 1 .06 3.02l-.06.06a2.3 2.3 0 0 1-3.8-.97");
}

.ywe686bcs {
  fill: var(--svg-color--abb4d9, #abb4d9);
  fill-rule: evenodd;
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.z17vodqhk {
  cx: 28.55px;
  cy: 18.4px;
  fill: var(--svg-color--fff, #fff);
  rx: 2.11px;
  ry: 1.97px;
}
</style><path class="ywe686bcs"/><path class="d_9x0pemn"/><g transform="translate(-1.1 -1.1)"><path class="flznhbbzd"/><ellipse class="z17vodqhk"/><path class="mff_mlbpk"/></g>`,
		"fallback": "vscode-icons:folder-type-expo-opened",
	});
}

export default Component;
