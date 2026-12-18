import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htm9gf6af.css';
import '../../css/g/gmv8ylxus.css';
import '../../css/a/a23i0hbar.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/z/zvwj1nbbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="htm9gf6af"/><path class="gmv8ylxus"/><path class="a23i0hbar"/><path class="k6aaedqcg"/><path class="zvwj1nbbq"/></g>`,
		"fallback": "kubai-line:grid-3x3",
	});
}

export default Component;
