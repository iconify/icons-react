import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/a/av7u58b1e.css';
import '../../css/p/ptmp9fbbm.css';
import '../../css/d/ditoilb-d.css';
import '../../css/u/uq6zl1bzi.css';
import '../../css/b/bb-v4ab9c.css';
import '../../css/a/akt4mqb9x.css';
import '../../css/e/evenqmzpe.css';
import '../../css/a/aokrowbgj.css';
import '../../css/x/xc4hut70j.css';
import '../../css/a/af6bwubyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="av7u58b1e"/><path class="ptmp9fbbm"/><path class="ditoilb-d"/><path class="uq6zl1bzi"/><path class="bb-v4ab9c"/><path class="akt4mqb9x"/><path class="evenqmzpe"/><path class="aokrowbgj"/><path class="xc4hut70j"/><path class="af6bwubyz"/></g>`,
		"fallback": "biskit:bank",
	});
}

export default Component;
