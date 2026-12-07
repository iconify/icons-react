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
		"content": `<style>.bnu67zbco {
  cx: 6.2px;
  cy: 11.67px;
  r: 1.5px;
  fill: var(--svg-color--6682df, #6682df);
  stroke: var(--svg-color--4063d8, #4063d8);
}

.cv5u7_bpl {
  stroke-width: var(--svg-stroke-width--0-23px, 0.23px);
}

.grr0spbrn {
  cx: 21.42px;
  cy: 11.67px;
  r: 1.5px;
  fill: var(--svg-color--d5635c, #d5635c);
  stroke: var(--svg-color--cb3c33, #cb3c33);
}

.p77y5nbct {
  fill: var(--svg-color--252525, #252525);
  d: path("M7.45 22v-8.22l-2.43.66v8.7a3 3 0 0 1-.11.96a.34.34 0 0 1-.31.24a.4.4 0 0 1-.21-.07a1 1 0 0 1-.29-.3a3 3 0 0 0-.37-.41a1 1 0 0 0-.6-.2a1.2 1.2 0 0 0-.83.25a.8.8 0 0 0-.3.62a.9.9 0 0 0 .54.77a3 3 0 0 0 1.56.32a7 7 0 0 0 1.37-.12a2.4 2.4 0 0 0 1.06-.48a2.3 2.3 0 0 0 .68-1.02a5 5 0 0 0 .24-1.7m3.37-8H8.4v5.63a2 2 0 0 0 .22.97a3 3 0 0 0 .6.8a3 3 0 0 0 .9.54a3 3 0 0 0 1.1.2a3 3 0 0 0 1.04-.24a4 4 0 0 0 1.02-.65v.74h2.43v-8h-2.42v5.77a3 3 0 0 1-.65.7a1 1 0 0 1-.65.29a1 1 0 0 1-.45-.1a1 1 0 0 1-.38-.23a1 1 0 0 1-.25-.35a1 1 0 0 1-.09-.44Zm8.25 7.98V10.13l-2.4.67v11.18Zm.96-7.54v7.54h2.43v-8.2Zm7.54 3.42v2.3q-.37.28-.67.46a1 1 0 0 1-.6.18a.5.5 0 0 1-.28-.09a1 1 0 0 1-.23-.24a1 1 0 0 1-.17-.36a2 2 0 0 1-.06-.42a1 1 0 0 1 .18-.55a2 2 0 0 1 .47-.5a5 5 0 0 1 .65-.43zM30 21.98V16a2 2 0 0 0-.19-.9a2 2 0 0 0-.6-.69a3 3 0 0 0-1.02-.44a6 6 0 0 0-1.5-.15a6 6 0 0 0-1.3.14a5 5 0 0 0-1.11.4a2.4 2.4 0 0 0-.76.61a1.2 1.2 0 0 0-.28.77a1 1 0 0 0 .32.74a1.2 1.2 0 0 0 .83.3a1.4 1.4 0 0 0 .55-.1a1 1 0 0 0 .33-.26a1 1 0 0 0 .17-.37a2 2 0 0 0 .04-.44a1 1 0 0 1 .22-.67a1 1 0 0 1 .8-.27a1 1 0 0 1 .79.32a1.6 1.6 0 0 1 .29 1.08v.79l-.26.06l-1 .31q-.5.16-.95.36a8 8 0 0 0-.87.43a4 4 0 0 0-.7.53a2 2 0 0 0-.48.67a2 2 0 0 0-.18.83a2 2 0 0 0 .17.82a2 2 0 0 0 .47.66a2 2 0 0 0 .75.43a3 3 0 0 0 1 .16a4 4 0 0 0 .7-.06a3 3 0 0 0 .53-.16a2 2 0 0 0 .43-.25l.4-.32v.64Z");
}

.vrkcqt9ke {
  cx: 23.39px;
  cy: 8.3px;
  r: 1.5px;
  fill: var(--svg-color--60ad51, #60ad51);
  stroke: var(--svg-color--389826, #389826);
}

.zbs_wmhxt {
  cx: 25.35px;
  cy: 11.67px;
  r: 1.5px;
  fill: var(--svg-color--aa79c1, #aa79c1);
  stroke: var(--svg-color--9558b2, #9558b2);
}
</style><path class="p77y5nbct"/><g class="cv5u7_bpl"><circle class="bnu67zbco"/><circle class="grr0spbrn"/><circle class="vrkcqt9ke"/><circle class="zbs_wmhxt"/></g>`,
		"fallback": "vscode-icons:file-type-julia2",
	});
}

export default Component;
