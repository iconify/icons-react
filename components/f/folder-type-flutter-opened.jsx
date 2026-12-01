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
		"content": `<style>.b7bawbb-k {
  fill: var(--svg-color--786fe7, #786fe7);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.fu2cotptf {
  fill: var(--svg-color--41d0fd, #41d0fd);
  d: path("M16.83 23.08L29.9 9.9h-6.07L13.78 19.95z");
}

.g__cv2b6l {
  fill: var(--svg-color--1fbcfd, #1fbcfd);
  d: path("m21.43 27.62l3.1-3.08l-3.14-3l-3.06 3.03z");
}

.g4-2e8euo {
  fill: var(--svg-color--40d0fd, #40d0fd);
  d: path("m21.39 21.55l2.44-2.38h6.07l-5.38 5.37z");
}

.o_nb0ibmo {
  fill: var(--svg-color--095a9d, #095a9d);
  d: path("m24.52 24.54l5.3 5.36h-6.1l-2.3-2.28z");
}

.vswqj-bhb {
  fill: var(--svg-color--786fe7, #786fe7);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.xd5arhb3v {
  fill: var(--svg-color--0e5199, #0e5199);
  d: path("m21.43 27.62l2.88-.96l-.97-.94z");
}
</style><path class="vswqj-bhb"/><path class="b7bawbb-k"/><path class="g4-2e8euo"/><path class="fu2cotptf"/><path class="g__cv2b6l"/><path class="o_nb0ibmo"/><path class="xd5arhb3v"/>`,
		"fallback": "vscode-icons:folder-type-flutter-opened",
	});
}

export default Component;
