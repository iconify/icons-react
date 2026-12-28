import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c3fv3329z {
  fill: var(--svg-color--280459, #280459);
  d: path("M24.94 2C27.74 2 30 4.26 30 7.06v17.88c0 2.8-2.26 5.06-5.06 5.06H7.06C4.26 30 2 27.74 2 24.94V7.06C2 4.26 4.26 2 7.06 2zM18.9 8.74l-2.61-.52c-.38 1.77-.76 3.54-1.13 5.31c-.69 3.24-1.38 6.48-2.07 9.73c.83.17 1.64.33 2.45.49l.16.03c1.07-5.02 2.13-10.02 3.2-15.04M6.28 16.11c1.63 1.68 3.23 3.34 4.85 5l.41-.38c.52-.46 1.02-.92 1.53-1.39l-1.17-1.2l-1.97-2.03c.85-.87 1.68-1.72 2.52-2.59c.21-.21.42-.42.62-.64c-.35-.31-.69-.62-1.04-.93l-.9-.81l-2.43 2.49c-.8.83-1.61 1.65-2.42 2.48m14.59-4.97c-.39.36-.78.7-1.16 1.05l-.78.69c1.06 1.09 2.09 2.16 3.14 3.23l-1.97 2.03l-1.17 1.2c.44.41.88.81 1.32 1.21c.21.19.42.37.63.56c.59-.61 1.19-1.23 1.79-1.84c1.01-1.05 2.03-2.1 3.05-3.16l-3.61-3.7z");
}
</style><path class="c3fv3329z"/>`,
		"fallback": "vscode-icons:file-type-light-devbox",
	});
}

export default Component;
