import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s7v1wibpe.css';
import '../../css/u/ur1mupb6j.css';
import '../../css/y/ywtyoi5ky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s7v1wibpe"/><path class="ur1mupb6j"/><path class="ywtyoi5ky"/></g>`,
		"fallback": "kubai-line:file-music",
	});
}

export default Component;
