import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bq8fybclm.css';
import '../../css/w/wrs3k23-i.css';
import '../../css/f/fn6jk9btf.css';
import '../../css/k/kq5go-b6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bq8fybclm"/><path class="wrs3k23-i"/><path class="fn6jk9btf"/><path class="kq5go-b6q"/></g>`,
		"fallback": "kubai-line:newspaper",
	});
}

export default Component;
