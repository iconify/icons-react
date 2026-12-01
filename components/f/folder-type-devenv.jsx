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
		"content": `<style>.gd58clbxc {
  fill: var(--svg-color--425c82, #425c82);
  d: path("M20.65 19.5h4.3v4.3h-4.3zm4.9 0h4.3v4.3h-4.3z");
}

.idhwqcc4r {
  fill: var(--svg-color--425c82, #425c82);
  d: path("M20.65 14.6h4.3v4.3h-4.3z");
}

.ntqw9ablp {
  fill: var(--svg-color--425c82, #425c82);
  d: path("M25.55 24.4h4.3v4.3h-4.3z");
}

.si7-5wbhy {
  fill: var(--svg-color--4f6e9c, #4f6e9c);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}

.ymm9u16sj {
  fill: var(--svg-color--fbfbfb, #fbfbfb);
  d: path("M10.85 24.4h4.3v4.3h-4.3zm4.9 0h4.3v4.3h-4.3zm4.9 0h4.3v4.3h-4.3z");
}

.z-vw76yyb {
  fill: var(--svg-color--fbfbfb, #fbfbfb);
  d: path("M15.75 19.5h4.3v4.3h-4.3z");
}
</style><path class="si7-5wbhy"/><path class="idhwqcc4r"/><path class="z-vw76yyb"/><path class="gd58clbxc"/><path class="ymm9u16sj"/><path class="ntqw9ablp"/>`,
		"fallback": "vscode-icons:folder-type-devenv",
	});
}

export default Component;
