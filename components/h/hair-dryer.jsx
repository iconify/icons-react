import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m-jnmfdka.css';
import '../../css/b/bnksj2emq.css';
import '../../css/b/b-hy9ga5o.css';
import '../../css/g/glyezgbdu.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m-jnmfdka"/><path class="bnksj2emq"/><path class="b-hy9ga5o"/><path class="glyezgbdu"/></g>`,
		"fallback": "kubai-duotone:hair-dryer",
	});
}

export default Component;
