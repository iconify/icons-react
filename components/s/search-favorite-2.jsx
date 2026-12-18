import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to-5kdesz.css';
import '../../css/p/p_4ra0bvj.css';
import '../../css/p/pqf2bh1jk.css';
import '../../css/c/cq9t-0tfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to-5kdesz"><path class="p_4ra0bvj"/><path class="pqf2bh1jk"/><path class="cq9t-0tfa"/></g>`,
		"fallback": "biskit:search-favorite-2",
	});
}

export default Component;
