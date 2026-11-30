import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kgj-2cc9w.css';
import '../../css/x/xi65toyuz.css';
import '../../css/p/pt-3kkb2k.css';
import '../../css/a/ae0h5kb0o.css';
import '../../css/j/j5p4kgbpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kgj-2cc9w"/><path class="xi65toyuz"/><path class="kgj-2cc9w"/><path class="pt-3kkb2k"/><path class="ae0h5kb0o"/><path class="j5p4kgbpd"/></g>`,
		"fallback": "kineticons:receipt-japanese-yen-duotone",
	});
}

export default Component;
