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
		"content": `<style>.c4asdd3ia {
  fill: var(--svg-color--d06e35, #d06e35);
  d: path("M25.64 20.12a1.06 1.06 0 1 0 1.09 1.06a1.1 1.1 0 0 0-1.1-1.06");
}

.ceet5fjvi {
  fill: var(--svg-color--fff, #fff);
  d: path("M25.96 21.1a.27.27 0 1 1 .28-.27a.27.27 0 0 1-.28.27");
}

.csm0qiabp {
  fill: var(--svg-color--fff, #fff);
  d: path("M23.52 24.62c-1.34-2.1-.78-6.99 2.75-7.69a2.3 2.3 0 0 1 2.5 1.85c.87 2.91-4.3 6.99-5.25 5.84");
}

.fsd8uubfm {
  fill: var(--svg-color--d06e35, #d06e35);
  d: path("m25.2 14.35l.6-2.1a1.2 1.2 0 0 0 1.08-1.16a1.2 1.2 0 0 0-2.4 0a1.2 1.2 0 0 0 .59 1l-.59 2.06a13 13 0 0 0-3.09-.39l-.26.12v15.94l.26.08c1.58 0 8.5-4.65 8.51-9.64c0-3.58-2.45-5.19-4.7-5.9");
}

.k503f-b7j {
  fill: var(--svg-color--b57757, #b57757);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.n0u6n3bay {
  fill: var(--svg-color--fff, #fff);
  d: path("M16.98 21.13a.27.27 0 1 1 .27-.27a.27.27 0 0 1-.27.27");
}

.o058gj_9x {
  fill: var(--svg-color--f17b36, #f17b36);
  d: path("M17.3 20.15a1.06 1.06 0 1 0 1.1 1.06a1.1 1.1 0 0 0-1.1-1.06");
}

.t1vgpzpcg {
  fill: var(--svg-color--f17b36, #f17b36);
  d: path("m18.28 14.2l-.58-2.14a1.2 1.2 0 0 0 .56-.98a1.2 1.2 0 0 0-2.4 0a1.2 1.2 0 0 0 1.2 1.16l.58 2.15c-2.28.73-4.75 2.34-4.75 5.87c.05 5.09 6.92 9.64 8.5 9.64V13.77a13 13 0 0 0-3.1.43");
}

.tx5wxy9gi {
  fill: var(--svg-color--fff, #fff);
  d: path("M19.5 24.62c-.95 1.15-6.13-2.93-5.25-5.85a2.3 2.3 0 0 1 2.5-1.84c3.52.7 4.1 5.59 2.74 7.69Z");
}
</style><path class="k503f-b7j"/><path class="fsd8uubfm"/><path class="csm0qiabp"/><path class="c4asdd3ia"/><path class="ceet5fjvi"/><path class="t1vgpzpcg"/><path class="tx5wxy9gi"/><path class="o058gj_9x"/><path class="n0u6n3bay"/>`,
		"fallback": "vscode-icons:folder-type-platformio",
	});
}

export default Component;
