import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/m/m79bzfmuj.css';
import '../../css/b/bxopm3bxo.css';
import '../../css/v/vn-jqvqsi.css';
import '../../css/z/zim5a8bql.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="m79bzfmuj"/><path class="bxopm3bxo"/></g><path class="vn-jqvqsi"/><path class="zim5a8bql"/>`,
		"fallback": "pikaicons:grid-dashboard-02-duo-solid",
	});
}

export default Component;
