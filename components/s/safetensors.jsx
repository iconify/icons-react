import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ynbjbz30f.css';
import '../../css/r/rw9gvcbmy.css';
import '../../css/z/zy-_e1rgw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ynbjbz30f"/><path class="rw9gvcbmy"/><path class="zy-_e1rgw"/>`,
		"fallback": "material-icon-theme:safetensors",
	});
}

export default Component;
