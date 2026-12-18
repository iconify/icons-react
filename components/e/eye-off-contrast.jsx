import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/l/l52lz739f.css';
import '../../css/z/zp2qg4bty.css';
import '../../css/a/a5kia-zsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="l52lz739f"/><path class="zp2qg4bty"/></g><path class="a5kia-zsz"/>`,
		"fallback": "pikaicons:eye-off-contrast",
	});
}

export default Component;
