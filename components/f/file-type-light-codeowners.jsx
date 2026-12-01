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
		"content": `<style>.ahnok-bnc {
  fill: var(--svg-color--57606a, #57606a);
  fill-rule: evenodd;
  d: path("M16.17 4a.3.3 0 0 0-.19 0L5.78 7.31a.3.3 0 0 0-.21.3v6.24c0 6.74 4.06 11.72 10.42 14.13a.3.3 0 0 0 .17 0c6.37-2.4 10.43-7.39 10.43-14.13V7.6a.3.3 0 0 0-.22-.29Zm-.75-1.77a2 2 0 0 1 1.32 0l10.2 3.32a2.2 2.2 0 0 1 1.5 2.05v6.25c0 7.65-4.66 13.23-11.63 15.86a2.2 2.2 0 0 1-1.48 0C8.38 27.05 3.7 21.47 3.7 13.85V7.6a2.2 2.2 0 0 1 1.5-2.05Zm1.9 13.72a2.5 2.5 0 0 0 1.23-2.1a2.47 2.47 0 1 0-4.94 0a2.5 2.5 0 0 0 1.24 2.13v3.43a1.24 1.24 0 1 0 2.46 0Z");
}
</style><path class="ahnok-bnc"/>`,
		"fallback": "vscode-icons:file-type-light-codeowners",
	});
}

export default Component;
