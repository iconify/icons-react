import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.giuifukpc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M37.17 36.458L20.613 40.95s-2.446.553-3.05-1.954c-.532-2.19 1.78-2.979 1.78-2.979l16.54-4.431s1.013-.328 1.494-1.197c.47-.86.245-1.76.245-1.76L31.634 6.183s-.399-1.044-1.32-1.453c-1.085-.481-2.16-.061-2.16-.061L12.138 8.968s-2.2.48-3.153 2.436c-1.043 2.139-.409 3.602-.409 3.602l6.775 25.044s.328 1.688 2.405 2.968c1.351.829 4.074.337 4.074.337l15.791-4.298s1.28-.215 1.853-1.545c.44-1.003-.287-3.173-.287-3.173l-.542-1.77");
}

.t5tor_qle {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.115 12.97c.061-.758 1.033-1.014 1.474-.39l.174.267a.79.79 0 0 0 .583.338l.399.04c.737.082.993 1.024.389 1.464l-.317.235a.79.79 0 0 0-.338.584l-.02.327c-.062.757-1.044 1.013-1.474.39l-.184-.267a.79.79 0 0 0-.584-.338l-.389-.04a.813.813 0 0 1-.399-1.464l.328-.235a.8.8 0 0 0 .327-.584zm-3.429 6.191c.062-.757 1.034-1.023 1.474-.399l1.3 1.894a.79.79 0 0 0 .583.337l2.303.246c.737.072.993 1.023.389 1.453l-1.873 1.361a.78.78 0 0 0-.328.594l-.194 2.282c-.061.758-1.034 1.024-1.464.4l-1.31-1.894a.82.82 0 0 0-.583-.338l-2.303-.245c-.737-.072-.992-1.024-.389-1.454l1.873-1.36a.83.83 0 0 0 .338-.594z");
}
</style><path class="giuifukpc"/><path class="t5tor_qle"/>`,
		"fallback": "arcticons:hardcover",
	});
}

export default Component;
