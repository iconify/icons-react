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
		"content": `<style>.b7i3-ov_w {
  stroke: var(--svg-color--7a550f, #7a550f);
}

.bk31lyb0o {
  fill: var(--svg-color--b87e44, #b87e44);
  d: path("M23.38 30.32c.31 1.84 6-1.24 4.84-3.2c-.15-1-5 1.53-4.84 3.2z");
}

.o_vk1vbvr {
  fill: var(--svg-color--fcd056, #fcd056);
  stroke: var(--svg-color--b8973d, #b8973d);
  d: path("M8.83 12.27c.48-.5 2.19 1.53 1.84 2.14c-.56.97-2.18 2.33-2.18 2.74c0 .4.81.65.81 1.4c0 .4-3.23.04-3.23-.2c-.25-.18-.74-2.55-.64-3.77s1.31 1.1 1.5.8c1.17-1.82 1.42-2.6 1.9-3.1z");
}

.p_yx7s4vb {
  fill: var(--svg-color--bababa, #bababa);
  d: path("M8.054 5.21c2.305-2.57 9.27-3.512 11.056-2.61s7.289 7.82 6.259 9.516c-1.737 2.835-4.67 4.915-5.21 5.327c-.627-.98-4.561.687-3.659 2.462c.069.746-3.826 2.551-5.591 2.708a1 1 0 0 1-.393 0c-2.354-.294-6.474-4.944-6.965-6.838c-.893-3.374 3.62-9.613 4.493-10.565");
}

.qufxb6bgy {
  fill: var(--svg-color--89a5e8, #89a5e8);
  stroke: var(--svg-color--456abf, #456abf);
  d: path("M10.9 6.62c-.55-1.6 6.94-2.75 6.95-2.1c.91.15 4.8 5.83 4.25 5.75c.03 1.05-4.96 3.23-5.95 2.8c-.56 0-4.26-3.5-5.25-6.45z");
}

.r0vzobbcu {
  stroke: var(--svg-color--6b6b6b, #6b6b6b);
  stroke-opacity: 0.78;
  d: path("M6.83 5.05c2.44-2.72 9.75-3.71 11.63-2.75c1.87.96 7.64 8.23 6.56 10.02M6.83 5.04c-.9 1-5.63 7.58-4.7 11.14c.52 2 4.85 6.9 7.27 7.2M6.83 5.04c4.47 8.16 9.29 10.94 8.89 11.49m9.3-4.21c-1.81 2.99-4.9 5.18-5.47 5.61c-.66-1.04-4.78.72-3.83 2.6c.07.85-4.77 3.04-6.31 2.85m15.61-11.06l-9.3 4.21m-6.3 6.85c1.71.54 5.9-6.3 6.3-6.85");
}

.sjoqqml9w {
  stroke: var(--svg-color--fff, #fff);
  stroke-linecap: round;
  d: path("m18.1 9.75l.02.14v.04l.04.05l.03.08l.03.05l.03.06l.04.05l.05.1l.04.06l.06.1l.02.06l.05.1l.03.07l.04.06l.04.1l.01.03l.02.03l.02.02l.03.06l.03.06l.02.05l.03.05l.05.08v.01l.01.01v.01l.02.03v.03l.02.03l.01.04m-1.78-1.36l.13-.08l.06-.03l.05-.03l.04-.03l.1-.05l.04-.02l.1-.05l.04-.03l.05-.02l.09-.05l.04-.02l.18-.09l.08-.04l.18-.08l.09-.03l.12-.05l.03-.01l.06-.02l.05-.02h.03l.12-.07m1.47-.47l-.14-.07h-.02l-.1-.03h-.1l-.1.02l-.1.1h-.04l-.1.1l-.04.07l-.04.06l-.04.1l-.04.17v.27l.07.16l.05.1l.04.02h.06l.06.05h.13l.18-.06l.06-.03l.06-.03l.2-.07h.1l.1-.03l.19-.02h.05l.02.01l.05.02l.06.05l.02.02l.03.04v.03l.03.08v.21l-.04.1a1 1 0 0 1-.26.36l-.12.07l-.1.05l-.14.03h-.22l-.04.02h-.34l-.04-.02");
}

.z02_dkb9x {
  fill: none;
  stroke-width: var(--svg-stroke-width--0-41px, 0.41px);
}

.zxqwimyxl {
  fill: var(--svg-color--d1a656, #d1a656);
  d: path("M15.72 20.52c-.78-1.95 3.09-3.6 3.83-2.6l8.67 9.2c-.54-.97-5.64 1.9-4.64 3.6z");
}
</style><path class="p_yx7s4vb"/><g class="z02_dkb9x"><path transform="matrix(.95278 0 0 .94894 1.53 .43)" class="r0vzobbcu"/><g class="b7i3-ov_w"><path transform="matrix(.95278 0 0 .94894 1.53 .43)" class="zxqwimyxl"/><path transform="matrix(.95278 0 0 .94894 1.53 .43)" class="bk31lyb0o"/></g><path transform="matrix(.95278 0 0 .94894 1.53 .43)" class="qufxb6bgy"/><path transform="matrix(.95278 0 0 .94894 1.53 .43)" class="sjoqqml9w"/><path transform="matrix(.95278 0 0 .94894 1.53 .43)" class="o_vk1vbvr"/></g>`,
		"fallback": "vscode-icons:file-type-tsdown",
	});
}

export default Component;
