import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.q4c1es01m {
  fill: currentColor;
  d: path("M12.414 5H17a5 5 0 0 1 5 5v1.96a.998.998 0 0 1-1.411.911l-1.316-.594a3.01 3.01 0 0 0-3.301.504a1 1 0 0 1-.533.252A3.996 3.996 0 0 0 12 16.979c-.012.908.155 1.81.49 2.654A.998.998 0 0 1 11.56 21H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293Zm6.293 9.293c.336.335.792.707 1.293.707a1.997 1.997 0 0 1 2 2c-.001 2.409-1.487 4.011-3.606 4.919a1 1 0 0 1-.788 0c-.965-.414-1.874-.999-2.539-1.821C14.344 19.204 14 18.145 14 17c0-.531.21-1.039.586-1.414A2 2 0 0 1 16 15c.501 0 .957-.372 1.293-.707a1 1 0 0 1 1.414 0");
}
</style><path class="q4c1es01m"/>`,
		"fallback": "coolicons:folder-shield-corner-fill-round",
	});
}

export default Component;
