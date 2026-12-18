import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pt-h2tx4u.css';
import '../../css/e/e40qhdb0j.css';
import '../../css/g/gpxdmfbec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pt-h2tx4u"/><path class="e40qhdb0j"/><path class="gpxdmfbec"/></g>`,
		"fallback": "biskit:rss",
	});
}

export default Component;
