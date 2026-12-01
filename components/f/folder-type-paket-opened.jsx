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
		"content": `<style>.d_w8sibwz {
  fill: var(--svg-color--0a6ec9, #0a6ec9);
  d: path("M8.78 14.15L19.34 8.9l10.56 5.25v.69l-10.56 5.24l-10.56-5.23Z");
}

.gxj7_ji3n {
  fill: var(--svg-color--f2f2f2, #f2f2f2);
  d: path("M17.16 23.58L13.6 21.8c-.2-.1-.36.02-.36.26v2.4a.8.8 0 0 0 .36.62l3.58 1.78c.2.1.36-.01.36-.26v-2.4a.8.8 0 0 0-.38-.62m-.8 1.96l-2.28-1.13a.4.4 0 0 1-.18-.33q.01-.22.18-.15l2.28 1.14a.4.4 0 0 1 .18.33q-.02.21-.18.14m.33-.82l-2.61-1.32a.4.4 0 0 1-.18-.33q.02-.21.18-.15l2.6 1.32a.4.4 0 0 1 .19.33c0 .15-.09.2-.18.15");
}

.h4fu6073p {
  fill: var(--svg-color--0568c1, #0568c1);
  d: path("m8.78 14.15l10.56 5.24l10.56-5.24v10.5L19.3 29.9L8.79 24.65Z");
}

.ofvqskmps {
  fill: var(--svg-color--99c7f2, #99c7f2);
  d: path("m23.63 17.26l2.15-1.05v3.3l-.58-.1l-.61.74l-.96-.07Z");
}

.q1imd7ygz {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.q9efswbws {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.rj_gwub9g {
  fill: var(--svg-color--add4f7, #add4f7);
  d: path("m13.09 12.02l10.54 5.24l2.15-1.05l-10.58-5.25Z");
}

.uwm3b6j5l {
  fill: var(--svg-color--0663b4, #0663b4);
  d: path("M19.34 29.88V19.4L8.85 14.18h-.07v10.47l10.53 5.25Z");
}
</style><path class="q9efswbws"/><path class="q1imd7ygz"/><path class="d_w8sibwz"/><path class="h4fu6073p"/><path class="uwm3b6j5l"/><path class="rj_gwub9g"/><path class="ofvqskmps"/><path class="gxj7_ji3n"/>`,
		"fallback": "vscode-icons:folder-type-paket-opened",
	});
}

export default Component;
