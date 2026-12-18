import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/p/pq2nr7sve.css';
import '../../css/q/q8bpkdb1z.css';
import '../../css/z/zwzmvub8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="pq2nr7sve"/><path class="q8bpkdb1z"/></g><path class="zwzmvub8u"/>`,
		"fallback": "pikaicons:headphones-contrast",
	});
}

export default Component;
