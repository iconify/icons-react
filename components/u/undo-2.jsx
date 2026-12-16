import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bklqgobjb.css';
import '../../css/y/yc_tyaciu.css';
import '../../css/c/cvuthgyqz.css';
import '../../css/t/tcd4e6baw.css';
import '../../css/o/oaugw9a9t.css';
import '../../css/f/fr0ss2bwg.css';
import '../../css/f/f1c4ewb5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bklqgobjb wm-shadow"/><path class="wm-k yc_tyaciu"/><path class="cvuthgyqz wm-k"/><path class="tcd4e6baw wm-k"/><path class="oaugw9a9t wm-k"/><path class="fr0ss2bwg wm-k"/><path class="f1c4ewb5v wm-shine"/>`,
		"fallback": "withicons-pastel:undo-2",
	});
}

export default Component;
