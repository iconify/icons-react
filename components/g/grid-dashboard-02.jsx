import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u0okv1bph.css';
import '../../css/i/iow8fkbta.css';
import '../../css/i/it0ia9ref.css';
import '../../css/n/njsq2ygkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="u0okv1bph"/><path class="iow8fkbta"/><path class="it0ia9ref"/><path class="njsq2ygkf"/>`,
		"fallback": "pikaicons:grid-dashboard-02",
	});
}

export default Component;
