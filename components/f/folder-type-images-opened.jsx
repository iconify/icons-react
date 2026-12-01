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
		"content": `<style>.i35egybgu {
  fill: var(--svg-color--7bdbc0, #7bdbc0);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.ljr4tbskp {
  fill: var(--svg-color--2dcc9f, #2dcc9f);
  d: path("M29.9 14.68V29.9h-21V14.68z");
}

.lt_wgl6kh {
  fill: var(--svg-color--fff, #fff);
  d: path("M25.57 16.7a1.65 1.65 0 1 0 .85.47a1.7 1.7 0 0 0-.85-.47m-4.59 8.67l-4.08-5.68l-6.06 8.42H19zm2.95-3.08l-4.19 5.83h8.38z");
}

.t6lsf_ggr {
  fill: var(--svg-color--7bdbc0, #7bdbc0);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}
</style><path class="t6lsf_ggr"/><path class="i35egybgu"/><path class="ljr4tbskp"/><path class="lt_wgl6kh"/>`,
		"fallback": "vscode-icons:folder-type-images-opened",
	});
}

export default Component;
