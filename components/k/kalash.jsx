import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r91qjzs_d.css';
import '../../css/e/ez25u-byy.css';
import '../../css/r/rp86djbod.css';
import '../../css/w/wi-29_bts.css';
import '../../css/e/eehgvvbge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r91qjzs_d wm-a"/><path class="ez25u-byy wm-a"/><path class="rp86djbod wm-k"/><path class="wi-29_bts wm-k"/><path class="eehgvvbge wm-k"/>`,
		"fallback": "withicons-bauhaus:kalash",
	});
}

export default Component;
