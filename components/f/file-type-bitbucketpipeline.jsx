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
		"content": `<style>.dwte142lt {
  fill: var(--svg-color--94c748, #94c748);
  d: path("M2 9a7 7 0 0 1 7-7h14a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7z");
}

.xeomg2nkz {
  fill: var(--svg-color--101214, #101214);
  d: path("m22.82 15.73l-1.15 7c-.08.44-.38.7-.8.7H11.1c-.42 0-.72-.26-.8-.7l-2-12.53c-.08-.43.15-.7.55-.7h14.3c.4 0 .63.27.55.7l-.55 3.3q-.11.69-.8.67h-8.6q-.2 0-.18.24l.68 4.14q.04.17.2.17h3.1q.15 0 .2-.17l.48-3c.05-.36.3-.53.65-.53h3.37c.5 0 .65.26.58.7");
}
</style><path class="dwte142lt"/><path class="xeomg2nkz"/>`,
		"fallback": "vscode-icons:file-type-bitbucketpipeline",
	});
}

export default Component;
