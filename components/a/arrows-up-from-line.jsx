import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/b/bm-d_jb0v.css';
import '../../css/n/nmc8zjl9q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="asiyx6b6t"/><path class="bm-d_jb0v"/><path class="nmc8zjl9q"/></g>`,
		"fallback": "kubai-line:arrows-up-from-line",
	});
}

export default Component;
